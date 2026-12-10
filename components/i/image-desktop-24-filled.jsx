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
		"content": `<style>.l28j_c5re {
  fill: currentColor;
  d: path("M23 14a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-3v1.5h.25a.75.75 0 0 1 .746.824l.004.051c0 .276-.349.625-.625.625h-3.75c-.276 0-.625-.349-.625-.625q0-.026.004-.05L16 23.25a.75.75 0 0 1 .75-.75H17V21h-3a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1zm-11.441-.354a.75.75 0 0 1 .873-.006l.06.05A2 2 0 0 0 12 15v5c0 .365.1.706.27 1H6.25a3.24 3.24 0 0 1-1.703-.481l6.928-6.801zM17.75 3A3.25 3.25 0 0 1 21 6.25V13h-7l-.062.003l-.362-.355l-.129-.118a2.25 2.25 0 0 0-2.887-.006l-.136.124l-6.939 6.811A3.24 3.24 0 0 1 3 17.75V6.25A3.25 3.25 0 0 1 6.25 3zm-2.5 3.75a2 2 0 1 0 0 4a2 2 0 0 0 0-4");
}
</style><path class="l28j_c5re"/>`,
		"fallback": "fluent:image-desktop-24-filled",
	});
}

export default Component;
