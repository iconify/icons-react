import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kq24cbcdv.css';
import '../../css/d/d4jw7pbqm.css';
import '../../css/k/kd2nhv--c.css';
import '../../css/n/nfpj40bvx.css';
import '../../css/i/ixa6dpe0e.css';
import '../../css/s/sul8xtbfm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kq24cbcdv"/><path class="d4jw7pbqm"/><path class="kd2nhv--c"/><path class="nfpj40bvx"/><path class="ixa6dpe0e"/><path class="sul8xtbfm"/></g>`,
		"fallback": "biskit:voice-square",
	});
}

export default Component;
