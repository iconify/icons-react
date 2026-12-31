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
		"content": `<style>.cuyn6tgcc {
  fill: currentColor;
}

.gymjbqboj {
  d: path("M9.025 11h2.318a1 1 0 0 1 0 2H9.025c.045.955.172 1.904.379 2.837a1 1 0 0 1-1.952.438A19 19 0 0 1 7.023 13H3a1 1 0 0 1 0-2h4.023c.09-1.935.446-3.994 1.234-5.77c.366-.823.839-1.621 1.496-2.247C10.372 2.394 11.132 2 12 2c.679 0 1.319.252 1.859.654c1.157.865 1.872 2.355 2.312 3.695c.275.855.479 1.731.608 2.619a1 1 0 0 1-1.978.298a14 14 0 0 0-.531-2.293a8.2 8.2 0 0 0-.769-1.728C13.206 4.76 12.643 4 12 4c-.336 0-.634.209-.868.432c-.466.444-.788 1.028-1.047 1.61c-.374.842-.618 1.737-.788 2.64Q9.083 9.832 9.025 11M14 15.171V15a3 3 0 1 1 6 0v.171A3 3 0 0 1 22 18v1a3 3 0 0 1-3 3h-4a3 3 0 0 1-3-3v-1c0-1.27.803-2.405 2-2.829M16 15h2a1 1 0 0 0-2 0");
}

.y_d0p0b9h {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M12.991 12H7l.021 1.162l.063 1.13l.102 1.093l.14 1.051l.176 1.003l.21.952l.243.895l.276.836l.309.771l.289.593a10 10 0 0 1-6.711-11.021A10.01 10.01 0 0 1 11.86 2a10.01 10.01 0 0 1 9.982 8.219a1 1 0 0 1-1.626.944A4.95 4.95 0 0 0 18 10.095A5 5 0 0 0 12.991 12");
}
</style><g class="cuyn6tgcc"><path class="y_d0p0b9h"/><path class="gymjbqboj"/></g>`,
		"fallback": "coolicons:globe-lock-corner-bulk-round",
	});
}

export default Component;
