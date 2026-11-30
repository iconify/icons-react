import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/ht6w4n0zi.css';
import '../../css/r/rqknqyhsx.css';
import '../../css/d/dqwme0s9i.css';
import '../../css/a/a34wwc-8t.css';
import '../../css/c/cv2l72z1l.css';
import '../../css/n/n9xw5xb3v.css';
import '../../css/h/h_pu5qcqq.css';
import '../../css/w/wblbbebwg.css';
import '../../css/e/eym9bw7tr.css';
import '../../css/u/uih_zvhtv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ht6w4n0zi"/><path class="rqknqyhsx"/><path class="dqwme0s9i"/><path class="a34wwc-8t"/><path class="cv2l72z1l"/><path class="n9xw5xb3v"/><path class="h_pu5qcqq"/><path class="wblbbebwg"/><path class="eym9bw7tr"/><path class="uih_zvhtv"/></g>`,
		"fallback": "kineticons:arrows-up-from-line-duotone",
	});
}

export default Component;
