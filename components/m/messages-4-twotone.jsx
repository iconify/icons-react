import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/txebiqbmg.css';
import '../../css/p/pkbburi8h.css';
import '../../css/e/ekelstbfk.css';
import '../../css/u/uwf23zb3h.css';
import '../../css/d/dhrobwv9w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="txebiqbmg"/><path class="pkbburi8h"/><path class="ekelstbfk"/><path class="uwf23zb3h"/><path class="dhrobwv9w"/></g>`,
		"fallback": "fmicon:messages-4-twotone",
	});
}

export default Component;
