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

.pbeyyzbgj {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M12.991 12H7l.021 1.162l.063 1.13l.102 1.093l.14 1.051l.176 1.003l.21.952l.243.895l.276.836l.309.771l.281.577a1 1 0 0 1-.154-.041A10.002 10.002 0 0 1 11.939 2a10.01 10.01 0 0 1 9.903 8.219a1 1 0 0 1-1.626.945a4.9 4.9 0 0 0-1.974-1.012A5 5 0 0 0 12.991 12");
}

.vknwnrbnq {
  d: path("M9.025 11h1.331a1 1 0 0 1 0 2H9.025q.044.88.176 1.75a1.001 1.001 0 0 1-1.978.3a20 20 0 0 1-.2-2.05H3a1 1 0 0 1 0-2h4.023c.09-1.935.446-3.994 1.234-5.77c.366-.823.839-1.621 1.496-2.247C10.372 2.394 11.132 2 12 2c.679 0 1.319.252 1.859.654c1.157.865 1.872 2.355 2.312 3.695c.275.855.479 1.731.608 2.619a1 1 0 0 1-1.978.298a14 14 0 0 0-.531-2.293a8.2 8.2 0 0 0-.769-1.728C13.206 4.76 12.643 4 12 4c-.336 0-.634.209-.868.432c-.466.444-.788 1.028-1.047 1.61c-.374.842-.618 1.737-.788 2.64Q9.083 9.832 9.025 11M21 15a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-8a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1h1a3 3 0 1 1 6 0Zm-5 0h2a1 1 0 0 0-2 0");
}
</style><g class="cuyn6tgcc"><path class="pbeyyzbgj"/><path class="vknwnrbnq"/></g>`,
		"fallback": "coolicons:globe-lock-corner-bulk-sharp",
	});
}

export default Component;
