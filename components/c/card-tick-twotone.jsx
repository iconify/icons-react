import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gg6hyubxb.css';
import '../../css/n/nt_1ydb0w.css';
import '../../css/q/qy3v0h10p.css';
import '../../css/q/q6i15ebns.css';
import '../../css/i/igfw5ukhg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gg6hyubxb"/><path class="nt_1ydb0w"/><path class="qy3v0h10p"/><path class="q6i15ebns"/><path class="igfw5ukhg"/></g>`,
		"fallback": "fmicon:card-tick-twotone",
	});
}

export default Component;
