import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/suoio878d.css';
import '../../css/r/rdm18eb2b.css';
import '../../css/i/ixrnz4bju.css';
import '../../css/m/mps4fzb-l.css';
import '../../css/x/x-ysvwmab.css';
import '../../css/p/p42q9lbpw.css';
import '../../css/y/y_lnb5bon.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="suoio878d wm-shadow"/><path class="rdm18eb2b wm-k"/><path class="ixrnz4bju wm-k"/><path class="mps4fzb-l wm-k"/><path class="wm-k x-ysvwmab"/><path class="p42q9lbpw wm-k"/><path class="wm-shine y_lnb5bon"/>`,
		"fallback": "withicons-pastel:arrow-big-down",
	});
}

export default Component;
