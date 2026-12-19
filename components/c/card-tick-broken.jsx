import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/ms69qzc1g.css';
import '../../css/n/nt_1ydb0w.css';
import '../../css/z/zo7_-_btx.css';
import '../../css/q/qa-o63bmg.css';
import '../../css/h/h2h8ltbrw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ms69qzc1g"/><path class="nt_1ydb0w"/><path class="zo7_-_btx"/><path class="qa-o63bmg"/><path class="h2h8ltbrw"/></g>`,
		"fallback": "fmicon:card-tick-broken",
	});
}

export default Component;
