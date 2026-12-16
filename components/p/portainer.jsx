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
		"content": `<style>.fsfzifbib {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M13.242 33.812v-.34c-1.56-1.157-3.117-3.49-3.117-5.586c0-1.109.296-2.206.844-3.159h10.5c.561.954.845 2.05.844 3.16c-.002 1.41-1.04 2.221-1.04 2.221");
}

.xd6ps8yym {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M16.052 33.472c.555-1.929 2.691-3.37 5.228-3.37c1.634 0 3.092.595 4.092 1.537a6.2 6.2 0 0 1 3.034-.769c2.957 0 5.358 1.958 5.358 4.375c0 .503-.094.973-.286 1.425c.654.723 1.058 1.632 1.058 2.604c0 2.414-2.4 4.375-5.362 4.375c-1.307 0-2.499-.376-3.418-1.002c-.98 1.112-2.573 1.851-4.382 1.851c-2.075 0-3.88-.972-4.782-2.384a6.5 6.5 0 0 1-1.115.094c-2.957 0-5.379-1.961-5.379-4.375s2.401-4.375 5.38-4.375c.191-.017.383-.017.575.013zM8.36 11.882h31.28m-3.268 0l-10.62-6.11h-.578l-10.69 6.11m13.028 19.01v-19m-2.01-8.39v8.384m0-.004v19.03m-4.28-15.44l.022-3.518m-10.272 9.267h3.5v3.5h-3.5zm0-3.5h3.5v3.5h-3.5zm3.5 3.5h3.5v3.5h-3.5zm3.5 0h3.5v3.5h-3.5zm-3.5-3.5h3.5v3.5h-3.5zm5-2.249h3.5v3.5h-3.5z");
}
</style><path class="fsfzifbib"/><path class="xd6ps8yym"/>`,
		"fallback": "arcticons:portainer",
	});
}

export default Component;
