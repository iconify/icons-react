import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/t_ibxgbcg.css';
import '../../css/n/nusdwuqty.css';
import '../../css/a/aqe-x37st.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="t_ibxgbcg"/><path class="nusdwuqty"/><path class="aqe-x37st"/></g>`,
		"fallback": "kubai-line:tape-roll",
	});
}

export default Component;
