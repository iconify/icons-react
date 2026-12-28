import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vgfnrcc8l.css';
import '../../css/o/ol6en6bim.css';
import '../../css/x/xjsfynbtp.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vgfnrcc8l"/><path class="ol6en6bim"/><path transform="matrix(.96688 0 0 .96774 -24.2 -6.3)" class="xjsfynbtp"/>`,
		"fallback": "flag:aq-4x3",
	});
}

export default Component;
