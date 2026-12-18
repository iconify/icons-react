import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/k/kp3unqxzl.css';
import '../../css/h/hzjsb0bhp.css';
import '../../css/s/sy0-1obdb.css';
import '../../css/r/rhn29xbjh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="kp3unqxzl"/><path class="hzjsb0bhp"/><path class="sy0-1obdb"/><path class="rhn29xbjh"/></g>`,
		"fallback": "kubai-line:gamepad",
	});
}

export default Component;
