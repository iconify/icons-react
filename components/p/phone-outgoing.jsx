import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/y477-pbbl.css';
import '../../css/q/q0fa96kfa.css';
import '../../css/z/zs1yepr6f.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path transform="translate(-.664 -.664)scale(1.083)" class="y477-pbbl"/><path transform="translate(-.664 -.664)scale(1.083)" class="q0fa96kfa"/><path transform="translate(-.664 -.664)scale(1.083)" class="zs1yepr6f"/></g>`,
		"fallback": "kubai-duotone:phone-outgoing",
	});
}

export default Component;
