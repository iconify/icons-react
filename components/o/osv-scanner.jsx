import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/ypp8rvd_o.css';
import '../../css/y/y9fxnc-sk.css';
import '../../css/q/qsa1mwkvw.css';
import '../../css/m/mz737w0my.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<circle class="ypp8rvd_o"/><path class="y9fxnc-sk"/><path class="qsa1mwkvw"/><path class="mz737w0my"/>`,
		"fallback": "selfhst:osv-scanner",
	});
}

export default Component;
