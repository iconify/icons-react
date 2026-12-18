import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mseuoac8y.css';
import '../../css/q/qltculb6n.css';
import '../../css/r/rw7f0tb2o.css';
import '../../css/l/lpzos_bpj.css';
import '../../css/a/a0qqsy89r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mseuoac8y"/><path class="qltculb6n"/><path class="rw7f0tb2o"/><path class="lpzos_bpj"/><path class="a0qqsy89r"/></g>`,
		"fallback": "biskit:card-terminal",
	});
}

export default Component;
