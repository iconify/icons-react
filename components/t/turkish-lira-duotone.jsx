import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/ovhnnnb3d.css';
import '../../css/k/kwcv4yfxn.css';
import '../../css/d/dg6px622h.css';
import '../../css/h/hohfx4bdl.css';
import '../../css/e/eb9kw9b8c.css';
import '../../css/r/roctp5i7i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ovhnnnb3d"/><path class="kwcv4yfxn"/><path class="dg6px622h"/><path class="hohfx4bdl"/><path class="eb9kw9b8c"/><path class="roctp5i7i"/></g>`,
		"fallback": "kineticons:turkish-lira-duotone",
	});
}

export default Component;
