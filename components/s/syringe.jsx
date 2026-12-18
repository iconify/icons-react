import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sa94uzaye.css';
import '../../css/a/am8hg0qrf.css';
import '../../css/b/br4lmvbjp.css';
import '../../css/r/rvki0jbzk.css';
import '../../css/d/dat5qmb_q.css';
import '../../css/b/b9_sj4bnz.css';
import '../../css/l/l3o38pvue.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="sa94uzaye"/><path class="am8hg0qrf"/><path class="br4lmvbjp"/><path class="rvki0jbzk"/><path class="dat5qmb_q"/><path class="b9_sj4bnz"/><path class="l3o38pvue"/></g>`,
		"fallback": "biskit:syringe",
	});
}

export default Component;
