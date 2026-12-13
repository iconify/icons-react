import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qq5l1tbzd.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/geqqdr26k.css';
import '../../css/o/o73w3-f6f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qq5l1tbzd secondary"/><g class="dt0cm9dhy primary"><path class="geqqdr26k"/><path class="o73w3-f6f"/></g>`,
		"fallback": "iconaut:mysql-duo",
	});
}

export default Component;
