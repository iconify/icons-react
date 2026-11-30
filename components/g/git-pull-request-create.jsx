import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/k-mte-bfx.css';
import '../../css/d/dybkyubrq.css';
import '../../css/u/umq1zubnb.css';
import '../../css/e/eoij-duni.css';
import '../../css/z/zurgilb8h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="k-mte-bfx"/><path class="dybkyubrq"/><path class="umq1zubnb"/><path class="eoij-duni"/><path class="zurgilb8h"/></g>`,
		"fallback": "kubai-line:git-pull-request-create",
	});
}

export default Component;
