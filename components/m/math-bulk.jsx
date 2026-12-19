import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c1gmvpbxq.css';
import '../../css/l/ley25sb_s.css';
import '../../css/n/nxhxowbuq.css';
import '../../css/t/t6bwnjpbq.css';
import '../../css/d/dm_fedcki.css';
import '../../css/n/ngknj1sqs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="c1gmvpbxq"/><path class="ley25sb_s"/><path class="nxhxowbuq"/><path class="t6bwnjpbq"/><path class="dm_fedcki"/><path class="ngknj1sqs"/></g>`,
		"fallback": "fmicon:math-bulk",
	});
}

export default Component;
