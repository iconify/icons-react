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
		"content": `<style>.cuyn6tgcc {
  fill: currentColor;
}

.eztw8smwb {
  d: path("M12 7V3a1.002 1.002 0 0 1 1.707-.707l6 6A1 1 0 0 1 19 10h-4a3 3 0 0 1-3-3m2 0a1 1 0 0 0 1 1h1.586L14 5.414Zm4 6.126c.707.182 1.344.55 1.854 1.071l.11-.063a1 1 0 0 1 1 1.732l-.109.063a4.04 4.04 0 0 1 0 2.142l.109.063a1 1 0 0 1-1 1.732l-.11-.063c-.511.52-1.147.89-1.854 1.071V21a1 1 0 0 1-2 0v-.126a3.97 3.97 0 0 1-1.854-1.071l-.11.063a1 1 0 0 1-1-1.732l.109-.063a4.04 4.04 0 0 1 0-2.142l-.109-.063a1 1 0 0 1 1-1.732l.11.063A4 4 0 0 1 16 13.126V13a1 1 0 0 1 2 0ZM16.999 15a2 2 0 0 0-1.748 1.028a2.01 2.01 0 0 0 .032 2A2 2 0 1 0 17.001 15Z");
}

.los10pbcl {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M19.707 8.293A1 1 0 0 1 19 10h-1.785c-.122 0-.244-.007-.366-.002a3.05 3.05 0 0 0-1.376.413a2.96 2.96 0 0 0-1.017.989c-.089.142-.212.26-.358.342c-.232.129-.389.247-.677.257a3 3 0 0 0-1.885.758a3 3 0 0 0-.96 1.72l-.045 4.505V19a2.95 2.95 0 0 0 .401 1.5a.998.998 0 0 1-.866 1.5H9a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5h4c.265 0 .52.105.707.293ZM17 8l-4-4v2a2 2 0 0 0 2 2Z");
}
</style><g class="cuyn6tgcc"><path class="los10pbcl"/><path class="eztw8smwb"/></g>`,
		"fallback": "coolicons:file-settings-corner-bulk-round",
	});
}

export default Component;
