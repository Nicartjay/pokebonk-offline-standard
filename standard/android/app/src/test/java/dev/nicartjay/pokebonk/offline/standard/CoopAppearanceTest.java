package dev.nicartjay.pokebonk.offline.standard;

import org.junit.Test;
import org.json.JSONArray;
import org.json.JSONObject;
import static org.junit.Assert.*;

public final class CoopAppearanceTest {
    @Test public void publicProjectionKeepsSelectionsNotPrivateProfileFields() throws Exception {
        JSONObject selection=new JSONObject().put("avatar","tr:visionary").put("frame","s3c-1").put("title","idea")
            .put("skins",new JSONArray().put(155)).put("credential","never").put("stardust",10000);
        JSONObject safe=CoopAppearance.view(selection);
        assertEquals("s3c-1",safe.getString("frame"));assertEquals(4,safe.length());
        assertFalse(safe.toString().contains("never"));assertFalse(safe.has("stardust"));
        JSONObject member=new JSONObject().put("id","lan-host").put("name","Friend").put("slot",0).put("species",155)
            .put("ready",true).put("appearance",selection);
        JSONObject room=new JSONObject().put("phase","hosting").put("members",new JSONArray().put(member)).put("linked",false);
        for(String mode:new String[]{"stun-only","turn-fallback"}){
            JSONObject result=InternetPolicy.state(new JSONObject(room.toString()),mode);
            assertEquals("idea",result.getJSONArray("members").getJSONObject(0).getJSONObject("appearance").getString("title"));
            assertFalse(result.toString().contains("never"));
        }
    }
    @Test public void rejectsArtworkUrlsPathsMarkupAndUnboundedSkinLists() throws Exception {
        for(JSONObject bad:new JSONObject[]{
            new JSONObject().put("avatar","https://evil.invalid/avatar.png"),
            new JSONObject().put("frame","../../file"),new JSONObject().put("title","<script>"),
            new JSONObject().put("skins",new JSONArray().put(1.5)),
            new JSONObject().put("skins",new JSONArray().put(12000))})
            assertThrows(Exception.class,()->CoopAppearance.view(bad));
        JSONArray huge=new JSONArray();for(int i=0;i<513;i++)huge.put(4);
        assertThrows(Exception.class,()->CoopAppearance.view(new JSONObject().put("skins",huge)));
    }
}
