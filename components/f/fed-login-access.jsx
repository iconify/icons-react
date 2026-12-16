import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.mhwzhjbgl {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M5.5 24.484h9.453v13.653H5.5zm3.115 4.374v-1.367m3.223 1.367v-1.367m-3.223 5.344v-1.367m3.223 1.367v-1.367m8.714-2.439a1.244 1.244 0 0 0-2.487 0v1.778h2.487zm0 9.109v-2.786a1.244 1.244 0 1 0-2.487 0v2.786m6.895-9.9c-.23-.28-.57-.45-.96-.45c-.69 0-1.24.55-1.24 1.24v1.78h2.03m-2.03 7.33v-2.79c0-.68.55-1.24 1.24-1.24c.52 0 .96.31 1.14.76m.1 3.27v-2.79c0-.05 0-.1-.01-.15v-.01m9.265 2.95H42.5V24.484h-9.453m-18.094 0L24 19.445l9.047 5.039v3.007m-3.324-9.239v-.796a5.723 5.723 0 1 0-11.446 0v.796");
}

.p1ju-58ja {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M30.691 23.172v-4.92H17.309v4.92m22.076 5.686v-1.367m-3.223.683v-.683m3.223 5.344v-1.367M25.452 11.92V9.645L24 7.422l-1.452 2.223v2.275m-7.595 26.218h11.934m3.804-1.792v-6.343m-3.172 3.172h6.343m-8.632 2.023c.61 2.04 2.05 4.07 5.46 5.38c6.26-2.41 5.91-7.23 5.91-10.11v-2.18c-1.92-.6-3.9-.94-5.91-1.01c-2 .07-3.99.41-5.9 1.01v2.18c0 1.23-.07 2.81.35 4.4c.02.11.05.21.09.32z");
}
</style><path class="mhwzhjbgl"/><path class="p1ju-58ja"/>`,
		"fallback": "arcticons:fed-login-access",
	});
}

export default Component;
