import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/t/t09yktbdb.css';
import '../../css/q/qw9576b1m.css';
import '../../css/m/mm6ef7bph.css';
import '../../css/t/tfsihdbwc.css';
import '../../css/t/tw6xf8bnf.css';
import '../../css/n/nao9jzbcz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGAHzeyd2o" x1="9.75" x2="13.75" y1="7.02" y2="18" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="t09yktbdb wm-k"/><path class="qw9576b1m wm-deco"/><path fill="url(#SVGAHzeyd2o)" class="mm6ef7bph wm-k"/><path class="tfsihdbwc wm-shadow"/><path class="tw6xf8bnf wm-shine"/><path class="nao9jzbcz wm-shine"/></g>`,
		"fallback": "withicons-valentine:redo-2",
	});
}

export default Component;
