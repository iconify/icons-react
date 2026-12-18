import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/igx2f9bud.css';
import '../../css/q/q6ipdjboy.css';
import '../../css/s/s1mu4vbew.css';
import '../../css/m/mprie4b2v.css';
import '../../css/b/brvvcwb4s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="igx2f9bud"/><path class="q6ipdjboy"/><line x1="7" x2="7" y1="7.5" y2="11.5"/><path class="s1mu4vbew"/><path class="mprie4b2v"/><line x1="17" x2="17" y1="16.5" y2="20.5"/><path class="brvvcwb4s"/></g>`,
		"fallback": "nodo:dependency",
	});
}

export default Component;
