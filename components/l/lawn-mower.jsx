import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rf4hs30dp.css';
import '../../css/m/m-b__ibxs.css';
import '../../css/p/ppqndob_j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rf4hs30dp"/><circle class="m-b__ibxs"/><circle class="ppqndob_j"/><line x1="13" x2="19" y1="11" y2="4"/><line x1="17.75" x2="20.25" y1="3" y2="5"/></g>`,
		"fallback": "nodo:lawn-mower",
	});
}

export default Component;
