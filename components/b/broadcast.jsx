import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/azmd11b2o.css';
import '../../css/o/oh4mirbli.css';
import '../../css/o/o77615sih.css';
import '../../css/j/jm7hdcb2p.css';
import '../../css/h/haj028e2e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="azmd11b2o"/><path class="oh4mirbli"/><path class="o77615sih"/><path class="jm7hdcb2p"/><path class="haj028e2e"/></g>`,
		"fallback": "biskit:broadcast",
	});
}

export default Component;
