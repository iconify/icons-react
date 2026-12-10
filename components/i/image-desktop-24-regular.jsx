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
		"content": `<style>.km_mfrb9s {
  fill: currentColor;
  d: path("M23 14a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-3v1.5h.25a.75.75 0 0 1 .746.824l.004.051c0 .276-.349.625-.625.625h-3.75c-.276 0-.625-.349-.625-.625q0-.026.004-.05L16 23.25a.75.75 0 0 1 .75-.75H17V21h-3a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1zM17.75 3A3.25 3.25 0 0 1 21 6.25V13h-1.5V6.25a1.75 1.75 0 0 0-1.75-1.75H6.25A1.75 1.75 0 0 0 4.5 6.25v11.5q.002.313.104.594l5.822-5.701a2.25 2.25 0 0 1 3.02-.117l.128.118l.366.359a2 2 0 0 0-1.448.685a.75.75 0 0 0-.933-.044l-.083.07l-5.808 5.687q.275.098.582.099H12v.5c0 .365.1.706.27 1H6.25A3.25 3.25 0 0 1 3 17.75V6.25A3.25 3.25 0 0 1 6.25 3zm-2.498 3.5a2.252 2.252 0 1 1 0 4.504a2.252 2.252 0 0 1 0-4.504m0 1.5a.752.752 0 1 0 0 1.504a.752.752 0 0 0 0-1.504");
}
</style><path class="km_mfrb9s"/>`,
		"fallback": "fluent:image-desktop-24-regular",
	});
}

export default Component;
