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
		"content": `<style>.e9k_41k9w {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M6.6056 19.5388L2.1056 17.2888C1.428 16.95 1 16.2575 1 15.5L1 11.2C1 10.9887 1.0669 10.7828 1.1912 10.6119L6.8548 2.8237C7.2615 2.2642 7.8896 1.9903 8.5042 2.0001C9.1187 2.0099 9.7377 2.3036 10.1265 2.8757L12.496 6.3623L13.5823 5.1089C14.3111 4.2678 15.5866 4.1837 16.4197 4.9216L22.663 10.4514C22.8773 10.6412 23 10.9137 23 11.2L23 15.5C23 16.2575 22.572 16.95 21.8944 17.2888L12.8944 21.7888C12.3314 22.0704 11.6686 22.0704 11.1055 21.7888Z");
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
</style><g class="nrj6p8qat"><path class="e9k_41k9w"/><path class="lmygfq-ia"/></g>`,
		"fallback": "keyline-icons:terrain-two-tone",
	});
}

export default Component;
