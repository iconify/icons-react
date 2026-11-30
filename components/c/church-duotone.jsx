import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/d1ynwv3fo.css';
import '../../css/f/f2vh026ub.css';
import '../../css/s/sfjortb-o.css';
import '../../css/r/r1f1s9nql.css';
import '../../css/l/laoa0cbxi.css';
import '../../css/g/gnpj2gcot.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="d1ynwv3fo"/><path class="f2vh026ub"/><path class="sfjortb-o"/><path class="r1f1s9nql"/><path class="laoa0cbxi"/><path class="gnpj2gcot"/></g>`,
		"fallback": "kineticons:church-duotone",
	});
}

export default Component;
