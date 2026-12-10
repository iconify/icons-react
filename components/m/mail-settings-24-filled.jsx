import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.gaa6xfntu {
  fill: currentColor;
  d: path("M11.652 13.664a.75.75 0 0 0 .696 0l2.418-1.267A6.5 6.5 0 0 0 17.5 13c1.747 0 3.332-.69 4.5-1.812v5.562a3.25 3.25 0 0 1-3.065 3.245L18.75 20H5.25a3.25 3.25 0 0 1-3.245-3.065L2 16.75V8.608zM11.5 4a6.5 6.5 0 0 0-.5 2.5c0 1.992.897 3.774 2.309 4.967L12 12.153l-9.983-5.23a3.25 3.25 0 0 1 3.047-2.918L5.25 4zm4.565-2.099a2 2 0 0 0 2.9.001l.493-.518a5.3 5.3 0 0 1 1.484.922l-.186.63a2 2 0 0 0 1.45 2.511l.54.13a5.7 5.7 0 0 1 .005 1.807l-.584.144a2 2 0 0 0-1.44 2.496l.197.687a5.3 5.3 0 0 1-1.483.912l-.499-.524a2 2 0 0 0-2.898 0l-.493.518a5.3 5.3 0 0 1-1.485-.922l.187-.63a2 2 0 0 0-1.45-2.511l-.54-.13a5.7 5.7 0 0 1-.006-1.808l.584-.144a2 2 0 0 0 1.441-2.496l-.198-.686a5.3 5.3 0 0 1 1.482-.913zM17.504 5c-.8 0-1.45.672-1.45 1.5s.65 1.5 1.45 1.5s1.45-.672 1.45-1.5s-.65-1.5-1.45-1.5");
}
</style><path class="gaa6xfntu"/>`,
		"fallback": "fluent:mail-settings-24-filled",
	});
}

export default Component;
