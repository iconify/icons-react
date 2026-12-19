import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/y8y_icbim.css';
import '../../css/i/iz1syqbpj.css';
import '../../css/c/cdeij_qbt.css';
import '../../css/k/k7fz9xs8a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="y8y_icbim"/><path class="iz1syqbpj"/></g><path class="cdeij_qbt"/><path class="k7fz9xs8a"/></g>`,
		"fallback": "fmicon:toggle-on-circle-duotone",
	});
}

export default Component;
