package dev.nicartjay.pokebonk.offline.standard;

import java.util.HashSet;
import java.util.Set;
import org.json.JSONArray;
import org.json.JSONObject;

/** Public equipped cosmetics, never a save, credentials or an artwork URL. */
final class CoopAppearance {
    private static String text(JSONObject raw,String key,String pattern)throws Exception {
        Object item=raw.opt(key);
        if(item==null||item==JSONObject.NULL)return "";
        LanPolicy.require(item instanceof String&&((String)item).length()<=64&&((String)item).matches(pattern),
            "Invalid co-op appearance.");
        return (String)item;
    }
    static JSONObject view(JSONObject raw)throws Exception {
        if(raw==null)raw=new JSONObject();
        JSONObject out=new JSONObject()
            .put("avatar",text(raw,"avatar","(?:|tr:[a-z0-9-]+|mon:[1-9]\\d{0,3}(?:-\\d{1,4})?[scabxyefghvm]?)"))
            .put("frame",text(raw,"frame","[a-z0-9-]*"))
            .put("title",text(raw,"title","[a-zA-Z0-9:-]*"));
        Object selected=raw.opt("skins");
        if(selected==null||selected==JSONObject.NULL)selected=new JSONArray();
        LanPolicy.require(selected instanceof JSONArray&&((JSONArray)selected).length()<=512,"Invalid co-op Pokémon appearance.");
        JSONArray skins=new JSONArray();Set<Integer> seen=new HashSet<>();
        for(int i=0;i<((JSONArray)selected).length();i++){
            Object item=((JSONArray)selected).get(i);
            LanPolicy.require(item instanceof Number&&((Number)item).doubleValue()==((Number)item).intValue(),
                "Invalid co-op Pokémon appearance.");
            int id=((Number)item).intValue();
            LanPolicy.require(id>=-999&&id!=0&&id<12000,"Invalid co-op Pokémon appearance.");
            if(seen.add(id))skins.put(id);
        }
        return out.put("skins",skins);
    }
    static JSONArray roster(JSONArray raw)throws Exception {
        if(raw==null)raw=new JSONArray();
        LanPolicy.require(raw.length()<=512,"Invalid Versus selection roster.");
        java.util.SortedSet<Integer> ids=new java.util.TreeSet<>();
        for(int i=0;i<raw.length();i++){
            Object value=raw.get(i);
            LanPolicy.require(value instanceof Number&&((Number)value).doubleValue()==((Number)value).intValue()&&
                ((Number)value).intValue()>=1&&((Number)value).intValue()<=10000,"Invalid Versus selection roster.");
            ids.add(((Number)value).intValue());
        }
        JSONArray out=new JSONArray();for(int id:ids)out.put(id);return out;
    }
    private CoopAppearance(){}
}
