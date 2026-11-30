import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/l/lz_kxwb8u.css';
import '../../css/q/q0m24db3d.css';
import '../../css/q/q-lercbgz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="irrffbcbq"/><path class="lz_kxwb8u"/><path class="q0m24db3d"/><path class="q-lercbgz"/></g>`,
		"fallback": "kineticons:rows-4-duotone",
	});
}

export default Component;
