<?
namespace App\Http\Controllers;
use App\Models\Event;
use Illuminate\Http\Request;
class salle extends Controller {
    private string $name;
    private string $capacity;
public function construct( string $name,string $capacity){
 this->name=$name;
 this->capacite=$capacity

}
public function peutAccueillir(int $nombre){
{
        $user = Auth::user();

        if (!$user) {
            return redirect('/login')->with('error', 'Veuillez vous connecter.');
        }

        $exists = Reservation::where('user_id', $user->id)
            ->where('salle_id', $sall->id)
            ->exists();

        if ($exists) {
            return back()->with('error', 'Vous êtes déjà à cet salle.');
        }

        if ($event->reservations()->count() >= $event->capacity) {
            return back()->with('error', 'place complet.');
        }
}
}
}
