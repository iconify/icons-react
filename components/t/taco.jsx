import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/n/n2j_eablg.css';
import '../../css/b/bcbclvb9q.css';
import '../../css/m/m_b5gsetg.css';
import '../../css/w/wnnfx8bhb.css';
import '../../css/e/e--5nibls.css';
import '../../css/g/gn9qfu-qh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGTyTVOalg" x1="10" x2="14" y1="7.57" y2="20.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="n2j_eablg wm-k"/><path class="bcbclvb9q wm-deco"/><path fill="url(#SVGTyTVOalg)" class="m_b5gsetg wm-k"/><path class="wm-shadow wnnfx8bhb"/><path class="e--5nibls wm-shine"/><path class="gn9qfu-qh wm-shine"/></g>`,
		"fallback": "withicons-valentine:taco",
	});
}

export default Component;
