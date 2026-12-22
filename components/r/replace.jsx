import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/i/iuo9psbmv.css';
import '../../css/k/kkv6aybch.css';
import '../../css/d/dglk6bbxq.css';
import '../../css/e/e9rqq1bnv.css';
import '../../css/u/udxuhx4ax.css';
import '../../css/x/xjlwz4bcv.css';
import '../../css/g/g91w9yjub.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="iuo9psbmv"/><path class="kkv6aybch"/><path class="dglk6bbxq"/><path class="e9rqq1bnv"/><path class="udxuhx4ax"/><path class="xjlwz4bcv"/><path class="g91w9yjub"/></g>`,
		"fallback": "matita:replace",
	});
}

export default Component;
