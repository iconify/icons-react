import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/v/v7etadc2i.css';
import '../../css/k/krsxrxd7r.css';
import '../../css/k/kzij0wbqp.css';
import '../../css/s/svmhkabrd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="v7etadc2i"/><path class="krsxrxd7r"/><path class="kzij0wbqp"/><path class="svmhkabrd"/></g>`,
		"fallback": "matita:pound-sterling",
	});
}

export default Component;
