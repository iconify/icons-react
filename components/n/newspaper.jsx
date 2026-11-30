import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/utma7hbgp.css';
import '../../css/y/yhcj1mb6p.css';
import '../../css/l/l0il6ubpj.css';
import '../../css/u/uhiw6vb7q.css';
import '../../css/s/sc1ebacob.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="utma7hbgp"/><path class="yhcj1mb6p"/><path class="l0il6ubpj"/><path class="uhiw6vb7q"/><path class="sc1ebacob"/></g>`,
		"fallback": "kubai-duotone:newspaper",
	});
}

export default Component;
