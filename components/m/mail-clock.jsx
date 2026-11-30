import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/fbas2enip.css';
import '../../css/d/dz0jhdbwt.css';
import '../../css/q/q-8t8osaq.css';
import '../../css/q/qq2g7lb-v.css';
import '../../css/t/tvo4jqbvm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="fbas2enip"/><path class="dz0jhdbwt"/><path class="q-8t8osaq"/><path class="qq2g7lb-v"/><path class="tvo4jqbvm"/></g>`,
		"fallback": "kineticons:mail-clock",
	});
}

export default Component;
