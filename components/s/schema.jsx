import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hiwbs8bkj.css';
import '../../css/w/woemp4b5w.css';
import '../../css/k/kqdcrpbqx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="hiwbs8bkj"/><line x1="3" x2="11" y1="6.25" y2="6.25"/><rect class="woemp4b5w"/><line x1="13" x2="21" y1="16.75" y2="16.75"/><path class="kqdcrpbqx"/></g>`,
		"fallback": "nodo:schema",
	});
}

export default Component;
