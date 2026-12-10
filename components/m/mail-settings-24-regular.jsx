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
		"content": `<style>.c1q9hwbhi {
  fill: currentColor;
  d: path("M11.499 4a6.5 6.5 0 0 0-.422 1.5H5.25a1.75 1.75 0 0 0-1.744 1.606L3.5 7.25v.429l8.5 4.473l1.306-.688c.439.371.927.685 1.454.93l-2.41 1.27a.75.75 0 0 1-.603.042l-.097-.042l-8.15-4.29v7.376a1.75 1.75 0 0 0 1.606 1.744l.144.006h13.5a1.75 1.75 0 0 0 1.744-1.606l.006-.144v-4.484a6.5 6.5 0 0 0 1.5-1.078v5.562a3.25 3.25 0 0 1-3.065 3.245L18.75 20H5.25a3.25 3.25 0 0 1-3.245-3.065L2 16.75v-9.5a3.25 3.25 0 0 1 3.065-3.245L5.25 4zm4.562-2.099a2 2 0 0 0 2.9.001l.493-.518a5.3 5.3 0 0 1 1.485.922l-.187.63a2 2 0 0 0 1.45 2.51l.54.13a5.7 5.7 0 0 1 .005 1.808l-.584.144a2 2 0 0 0-1.44 2.496l.197.686c-.44.382-.939.693-1.483.913l-.498-.524a2 2 0 0 0-2.899-.001l-.493.52a5.3 5.3 0 0 1-1.485-.923l.187-.632a2 2 0 0 0-1.45-2.51l-.54-.13a5.7 5.7 0 0 1-.006-1.807l.584-.144a2 2 0 0 0 1.441-2.496l-.198-.687a5.3 5.3 0 0 1 1.483-.912zM17.5 5c-.8 0-1.45.672-1.45 1.5S16.7 8 17.5 8s1.45-.672 1.45-1.5S18.3 5 17.5 5");
}
</style><path class="c1q9hwbhi"/>`,
		"fallback": "fluent:mail-settings-24-regular",
	});
}

export default Component;
