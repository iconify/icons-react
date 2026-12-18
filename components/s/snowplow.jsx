import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/o48eutb-a.css';
import '../../css/n/nff7whbkp.css';
import '../../css/g/gp9f11kzr.css';
import '../../css/u/u4-ja2b5s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="o48eutb-a"/><line x1="8.25" x2="12.5" y1="16.5" y2="16.5"/><circle class="nff7whbkp"/><circle class="gp9f11kzr"/><path class="u4-ja2b5s"/><line x1="17" x2="19.25" y1="13.5" y2="13.5"/></g>`,
		"fallback": "nodo:snowplow",
	});
}

export default Component;
