import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/v-qj5ccgd.css';
import '../../css/m/mpi_5qvrd.css';
import '../../css/i/iq4utue0x.css';
import '../../css/k/kji1j2n3z.css';
import '../../css/k/k9x1wwxmj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="v-qj5ccgd"/><path class="mpi_5qvrd"/><path class="iq4utue0x"/><path class="kji1j2n3z"/><path class="k9x1wwxmj"/></g>`,
		"fallback": "kineticons:mail-question-duotone",
	});
}

export default Component;
