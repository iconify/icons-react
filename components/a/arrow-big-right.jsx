import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/olb2miqyh.css';
import '../../css/f/fo6z8rbum.css';
import '../../css/m/m_bxa3ivg.css';
import '../../css/c/cax1mwzvj.css';
import '../../css/u/uyolaw8oi.css';
import '../../css/v/vqfq-uacu.css';
import '../../css/j/jw4rmes_c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="olb2miqyh wm-shadow"/><path class="fo6z8rbum wm-k"/><path class="m_bxa3ivg wm-k"/><path class="cax1mwzvj wm-k"/><path class="uyolaw8oi wm-k"/><path class="vqfq-uacu wm-k"/><path class="jw4rmes_c wm-shine"/>`,
		"fallback": "withicons-pastel:arrow-big-right",
	});
}

export default Component;
