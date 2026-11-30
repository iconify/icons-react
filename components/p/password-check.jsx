import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/l38_-n2aj.css';
import '../../css/u/uaijavbel.css';
import '../../css/v/v5jjwoqpj.css';
import '../../css/t/tfe341b8a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="l38_-n2aj"/><path class="uaijavbel"/><path class="v5jjwoqpj"/><path class="tfe341b8a"/></g>`,
		"fallback": "kubai-line:password-check",
	});
}

export default Component;
