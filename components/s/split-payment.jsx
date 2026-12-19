import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xy2c45nbj.css';
import '../../css/u/ud6gghb9t.css';
import '../../css/i/ivcvr9vgr.css';
import '../../css/e/eh4zjsboz.css';
import '../../css/s/soc60zx5n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="xy2c45nbj"/><rect class="ud6gghb9t"/><rect class="ivcvr9vgr"/><rect class="eh4zjsboz"/><path class="soc60zx5n"/></g>`,
		"fallback": "siunta:split-payment",
	});
}

export default Component;
