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

.o83kajb4l {
  d: path("M22.707 20.293a.999.999 0 1 1-1.414 1.414l-19-19a.999.999 0 1 1 1.414-1.414Z");
}

.v9iwtvb7z {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m16.121 10.879l-3.707-3.707l2.879-2.879c.77-.771 1.784-1.678 2.886-1.899c.99-.197 1.836.207 2.528.899c1.951 1.952.536 3.878-1 5.414l-2.879 2.879ZM6.292 5.292l12.416 12.416l.125.5a2 2 0 0 1-.526 1.899l-.737.738a2.003 2.003 0 0 1-3.079-.305l-2.768-4.153L10 17.535v2.051A2 2 0 0 1 9.414 21l-.207.207a1.578 1.578 0 0 1-2.431-.241l-1.497-2.245l-2.245-1.497a1.578 1.578 0 0 1-.241-2.431L3 14.586A2 2 0 0 1 4.414 14h2.051l1.148-1.723L3.46 9.509a2.003 2.003 0 0 1-.305-3.079l.738-.737a2 2 0 0 1 1.899-.526Z");
}
</style><g class="cuyn6tgcc"><path class="v9iwtvb7z"/><path class="o83kajb4l"/></g>`,
		"fallback": "coolicons:plane-off-bulk",
	});
}

export default Component;
