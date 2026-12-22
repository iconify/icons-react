import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/y/y88rnn_9n.css';
import '../../css/m/mzsdc74hz.css';
import '../../css/w/wl2byubsf.css';
import '../../css/o/owzep3bon.css';
import '../../css/k/kh27orbhb.css';
import '../../css/p/pdm-__bhh.css';
import '../../css/t/toqyxejhp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="y88rnn_9n"/><path class="mzsdc74hz"/><path class="wl2byubsf"/><path class="owzep3bon"/><path class="kh27orbhb"/><path class="pdm-__bhh"/><path class="toqyxejhp"/></g>`,
		"fallback": "matita:chart-candlestick",
	});
}

export default Component;
