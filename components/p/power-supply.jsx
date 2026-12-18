import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lqlx9abjh.css';
import '../../css/r/rszj7dbfm.css';
import '../../css/k/kji2bhbmy.css';
import '../../css/y/ya9quxlal.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="lqlx9abjh"/><circle class="rszj7dbfm"/><circle class="kji2bhbmy"/><path class="ya9quxlal"/></g>`,
		"fallback": "nodo:power-supply",
	});
}

export default Component;
