import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/k/kzv5ybasg.css';
import '../../css/b/bqn-qlbiy.css';
import '../../css/u/ul96azuyq.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path transform="translate(-.664 -.664)scale(1.083)" class="kzv5ybasg"/><path transform="translate(-.664 -.664)scale(1.083)" class="bqn-qlbiy"/><path transform="translate(-.664 -.664)scale(1.083)" class="ul96azuyq"/></g>`,
		"fallback": "kubai-duotone:hospital-cross",
	});
}

export default Component;
