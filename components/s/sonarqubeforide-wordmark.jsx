import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rmddqvbyy.css';
import '../../css/q/qtc95p2bs.css';
import '../../css/q/qmkby-z3f.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rmddqvbyy"/><path class="qtc95p2bs"/><path class="qmkby-z3f"/>`,
		"fallback": "devicon:sonarqubeforide-wordmark",
	});
}

export default Component;
