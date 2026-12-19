import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/u/ublt9kb1d.css';
import '../../css/o/o4bzg1bsh.css';
import '../../css/e/e_z8tccin.css';
import '../../css/d/dez9ckbbu.css';
import '../../css/n/n5mlj0bja.css';
import '../../css/q/qhtk8-itj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ublt9kb1d"/><path class="o4bzg1bsh"/><path class="e_z8tccin"/></g><path class="dez9ckbbu"/><path class="n5mlj0bja"/><path class="qhtk8-itj"/></g>`,
		"fallback": "fmicon:triangle-company-logos-duotone",
	});
}

export default Component;
