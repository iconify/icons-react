import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/y6hy7y-tk.css';
import '../../css/m/m2p9o93ag.css';
import '../../css/q/ql5jkt3kf.css';
import '../../css/o/o820o0occ.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path transform="translate(-.664 -.664)scale(1.083)" class="y6hy7y-tk"/><path transform="translate(-.664 -.664)scale(1.083)" class="m2p9o93ag"/><path transform="translate(-.664 -.664)scale(1.083)" class="ql5jkt3kf"/><path transform="translate(-.664 -.664)scale(1.083)" class="o820o0occ"/></g>`,
		"fallback": "kubai-duotone:radio-tower",
	});
}

export default Component;
