import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/p/py93spb-y.css';
import '../../css/l/lyopfxogq.css';
import '../../css/p/p6v8pwbas.css';
import '../../css/p/plid1zrbt.css';
import '../../css/o/omunb-6vk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="py93spb-y"/><path class="lyopfxogq"/></g><path class="p6v8pwbas"/><path class="plid1zrbt"/><path class="omunb-6vk"/></g>`,
		"fallback": "fmicon:main-component-duotone",
	});
}

export default Component;
