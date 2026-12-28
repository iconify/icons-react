import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.cjd53vbuh {
  fill: currentColor;
  d: path("M22 11.2L12 16.2L2 11.2L2 15.5C2 15.8787 2.214 16.225 2.5528 16.3944L11.5528 20.8944C11.8343 21.0352 12.1657 21.0352 12.4472 20.8944L21.4472 16.3944C21.786 16.225 22 15.8787 22 15.5Z");
  stroke: none;
}

.lmygfq-ia {
  d: path("M2 11.2L7.6636 3.4118C8.0708 2.8517 8.9102 2.8651 9.2994 3.4378L11.669 6.9244C12.0381 7.4675 12.8217 7.5135 13.2517 7.0172L14.338 5.7639C14.7024 5.3433 15.3401 5.3012 15.7567 5.6702L22 11.2M2 11.2L12 16.2L22 11.2M2 11.2L2 15.5C2 15.8787 2.214 16.225 2.5528 16.3944L11.5528 20.8944C11.8343 21.0352 12.1657 21.0352 12.4472 20.8944L21.4472 16.3944C21.786 16.225 22 15.8787 22 15.5L22 11.2M12 16.2L12 20.9");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="cjd53vbuh"/><path class="lmygfq-ia"/></g>`,
		"fallback": "keyline-icons:terrain-fill",
	});
}

export default Component;
