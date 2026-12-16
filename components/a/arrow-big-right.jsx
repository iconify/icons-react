import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zgyup1bqi.css';
import '../../css/v/vxjh_2oft.css';
import '../../css/a/a9w7w2_zr.css';
import '../../css/q/qrakpfb7d.css';
import '../../css/o/of0xeebaa.css';
import '../../css/f/f9o20mo2u.css';
import '../../css/c/c9xjvlbuq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wm-shadow zgyup1bqi"/><path class="vxjh_2oft"/><path class="a9w7w2_zr"/><path class="qrakpfb7d"/><path class="of0xeebaa"/><path class="f9o20mo2u wm-shine"/><path class="c9xjvlbuq"/>`,
		"fallback": "withicons-plush:arrow-big-right",
	});
}

export default Component;
