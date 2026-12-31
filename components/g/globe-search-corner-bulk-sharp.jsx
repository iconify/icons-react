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

.t0ugvab8g {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M21.523 12h-1.248a1 1 0 0 1-.147-.122a5.74 5.74 0 0 0-2.615-1.512A5.81 5.81 0 0 0 11.754 12H7l.021 1.162l.063 1.13l.102 1.093l.14 1.051l.176 1.003l.21.952l.243.895l.276.836l.309.771l.29.595a10 10 0 0 1-6.648-7.591a10 10 0 0 1 3.344-9.518a9.995 9.995 0 0 1 16.432 6.701a1 1 0 0 1-.435.92");
}

.tpx0r9bwq {
  d: path("M9.025 11h.84a1 1 0 0 1 0 2h-.84q.051 1.013.218 2.013a.999.999 0 1 1-1.972.332A20 20 0 0 1 7.023 13H3a1 1 0 0 1 0-2h4.023c.09-1.935.446-3.994 1.234-5.77c.366-.823.839-1.621 1.496-2.247C10.372 2.394 11.132 2 12 2c.679 0 1.32.252 1.86.655c1.786 1.335 2.607 4.226 2.921 6.326a1 1 0 1 1-1.978.296q-.169-1.171-.53-2.298a8.4 8.4 0 0 0-.769-1.731c-.225-.369-.492-.73-.841-.99C12.472 4.115 12.244 4 12 4c-.336 0-.634.209-.868.432c-.466.444-.788 1.028-1.047 1.61C9.411 7.559 9.11 9.347 9.025 11m8.882 8.321a3.83 3.83 0 1 1 1.414-1.414l1.386 1.386a.999.999 0 1 1-1.414 1.414Zm-.614-2.028a1.829 1.829 0 1 0-2.587-2.586a1.829 1.829 0 0 0 2.587 2.586");
}
</style><g class="cuyn6tgcc"><path class="t0ugvab8g"/><path class="tpx0r9bwq"/></g>`,
		"fallback": "coolicons:globe-search-corner-bulk-sharp",
	});
}

export default Component;
