import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { searchNotes } from "../../services/search_services";
import { addNote } from "../../services/note_services";
import { useState } from "react";

export default function TabOneScreen() {
  const [note, setNote] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <View className="flex-1 bg-slate-50 px-6 py-8">
      <View className="w-full max-w-md self-center">
        <Text className="mb-2 text-base font-semibold text-slate-800">
          Add a note
        </Text>
        <TextInput
          value={note}
          onChangeText={setNote}
          accessibilityLabel="New note"
          placeholder="Enter a note..."
          className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-400"
        />
        <TouchableOpacity
          accessibilityRole="button"
          activeOpacity={0.8}
          onPress={() => {
            addNote(note);
          }}
          className="mt-3 items-center rounded-xl bg-blue-600 py-3"
        >
          <Text className="text-base font-semibold text-white">Add</Text>
        </TouchableOpacity>

        <Text className="mb-2 mt-8 text-base font-semibold text-slate-800">
          Search notes
        </Text>
        <TextInput
          accessibilityLabel="Search notes"
          placeholder="Search for a note..."
          returnKeyType="search"
          value={searchQuery}
          onChangeText={setSearchQuery}
          className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-400"
        />
        <TouchableOpacity
          accessibilityRole="button"
          activeOpacity={0.8}
          className="mt-3 items-center rounded-xl bg-slate-800 py-3"
          onPress={() => {
            searchNotes(searchQuery);
          }}
        >
          <Text className="text-base font-semibold text-white">Search</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
