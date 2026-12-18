import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c412nkdro.css';
import '../../css/f/f2pqn5bcc.css';
import '../../css/c/cmbpffb5g.css';
import '../../css/t/to2va6bho.css';
import '../../css/h/hexa9bb9o.css';
import '../../css/q/qlrij29di.css';
import '../../css/v/v4apigl1r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="c412nkdro"/><path class="f2pqn5bcc"/><path class="cmbpffb5g"/><path class="to2va6bho"/><path class="hexa9bb9o"/><path class="qlrij29di"/><path class="v4apigl1r"/></g>`,
		"fallback": "biskit:grid-edit",
	});
}

export default Component;
