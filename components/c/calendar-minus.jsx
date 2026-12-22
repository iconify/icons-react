import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/t/t-m70dclu.css';
import '../../css/b/bebge_jnv.css';
import '../../css/l/lhgk7obbn.css';
import '../../css/i/ib419yoka.css';
import '../../css/s/sngkbhxhb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="t-m70dclu"/><path class="bebge_jnv"/><path class="lhgk7obbn"/><path class="ib419yoka"/><path class="sngkbhxhb"/></g>`,
		"fallback": "matita:calendar-minus",
	});
}

export default Component;
