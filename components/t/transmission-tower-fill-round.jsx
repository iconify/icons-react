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
		"content": `<style>.imwtfrbxd {
  fill: currentColor;
  d: path("M5.051 20.684L8.613 10H8a3 3 0 0 0-3 3a1 1 0 0 1-2 0a5 5 0 0 1 1.464-3.536A4.98 4.98 0 0 1 8 8h1V6.414a4.4 4.4 0 0 1 .336-1.689a4.4 4.4 0 0 1 .957-1.432A2.4 2.4 0 0 1 12 2.586a2.4 2.4 0 0 1 1.707.707c.411.409.736.896.957 1.432A4.4 4.4 0 0 1 15 6.414V8h1c1.33 0 2.597.522 3.536 1.464A5 5 0 0 1 21 13a1 1 0 0 1-2 0a3 3 0 0 0-3-3h-.613l3.562 10.684a1.001 1.001 0 0 1-1.898.632L16.279 19H7.721l-.772 2.316a1.001 1.001 0 0 1-1.898-.632M13 6.414a2.4 2.4 0 0 0-.184-.924a2.4 2.4 0 0 0-.523-.783a.413.413 0 0 0-.586 0A2.4 2.4 0 0 0 11 6.414V8h2Zm-2.92 5.509L12 15.764l1.92-3.841L13.279 10h-2.558ZM13.618 17h1.995l-.798-2.393Zm-5.231 0h1.995l-1.197-2.393Z");
}
</style><path class="imwtfrbxd"/>`,
		"fallback": "coolicons:transmission-tower-fill-round",
	});
}

export default Component;
